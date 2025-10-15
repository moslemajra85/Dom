// let paragraphs = document.body.getElementsByTagName("p");
// document.body.insertBefore(paragraphs[1], paragraphs[0]);

// we want to replace the images by their alt text

// function replaceImages() {
//   const images = document.getElementsByTagName("img");
//   for (let i = 0; i < images.length; i++) {
//     let image = images[i];
//     let alt = image.alt;

//     if (alt) {
//       const text = document.createTextNode(alt);
//       image.parentNode.replaceChild(text, image);
//     }
//   }
// }

// replaceImages();

// const paragraphs = document.body.getElementsByTagName("p");
// document.body.insertBefore(paragraphs[1], paragraphs[0]);

function replaceImages() {
  let images = document.querySelectorAll("img");

  //let images = document.getElementsByTagName("img");

  for (let i = 0; i < images.length; i++) {
    const altText = images[i].alt;

    const textNode = document.createTextNode(altText);

    images[i].parentNode.replaceChild(textNode, images[i]);
  }

   
}

const btn = document.getElementById("btn");

btn.addEventListener("click", replaceImages);
