import { Component } from 'react';
import { Searchbar } from './Searchbar/Searchbar';
import { Button } from './Button/Button';
import { Loader } from './Loader/Loader';
import { fetchImages } from 'services/api';
import { ImageGallery } from './ImageGallery/ImageGallery';
import { Modal } from './Modal/Modal';

class App extends Component {
  state = {
    searchQuery: '',
    images: [],
    page: 1,
    isLoading: false,
    loadMore: false,
    showModal: false,
    largeImage: '',
  };

  componentDidUpdate(_, prevState) {
    const { searchQuery, page } = this.state;
    if (prevState.searchQuery !== searchQuery || prevState.page !== page)
      this.getImages(searchQuery, page);
  }

  getImages = async (searchQuery, page) => {
    this.setState({ isLoading: true });
    if (!searchQuery) {
      return;
    }
    try {
      const { hits, totalHits } = await fetchImages(searchQuery, page);
      if (hits.length === 0) alert('Nothing found!!!');
      this.setState(prevState => ({
        images: [...prevState.images, ...hits],
        loadMore: this.state.page < Math.ceil(totalHits / 12),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      this.setState({ isLoading: false });
    }
  };

  formSubmit = searchQuery => {
    this.setState({
      searchQuery,
      images: [],
      page: 1,
      loadMore: false,
    });
  };

  onLoadMore = () => {
    this.setState(prevState => ({
      page: prevState.page + 1,
    }));
  };

  onShoweModal = largeImage => {
    this.setState({
      showModal: true,
      largeImage,
    });
  };

  onCloseModal = () => {
    this.setState({
      showModal: false,
      largeImage: '',
    });
  };
  render() {
    const { images, loadMore, isLoading, showModal, largeImage } = this.state;
    return (
      <>
        <Searchbar formSubmit={this.formSubmit} />
        <ImageGallery images={images} showModal={this.onShoweModal} />
        {isLoading ? (
          <Loader />
        ) : (
          loadMore && <Button onClick={this.onLoadMore} />
        )}
        {showModal && (
          <Modal largeImage={largeImage} closeModal={this.onCloseModal} />
        )}
      </>
    );
  }
}

export default App;
