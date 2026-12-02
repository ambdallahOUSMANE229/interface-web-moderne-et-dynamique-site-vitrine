<script>
    import img from '../assets/images/wrap11.jpg';

    export default{
        data(){
            return{
                title: "Chawaram Royale",
                types: ["Royale", "Orientale", "04 Fromages", "Barbecue", "Végetarienne"],
                price: 12 ,
                image: img,
                ingredients: "sauce tomate, jambons, poulet",
            }
        }
    }   
</script>

<template>
    <article v-for="(type,index) in types" :key="index">
        <div class="product-img">
            <img :src="image" />
        </div>
        <div class="product-description"> 
            <h3>Wrap: {{ type }} </h3>
            <p>Prix : {{ price }} €</p>
            <p>{{ ingredients }} </p>
            <router-link :to="{name: 'product-details',  params:{nameProduct : type}}">Commander >></router-link>
                
        </div>
    </article> 
</template>

<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Cantarell:ital,wght@0,400;0,700;1,400;1,700&family=Raleway:ital,wght@0,100..900;1,100..900&display=swap');
    

    article{
        display: flex;
        justify-content: space-between;
        align-items: center;
        border: 1px solid #999;
        padding: 10px;
        margin-bottom: 10px;
        width: 470px;
        height: 200px;
    }

    .product-img{
        width: 200px;
        height: 150px;
        background-size: cover;
        background-position: center;
    }

    .product-img img{
        width: 200px;
        height: 150px;
        object-fit: cover;
    }

    .product-description{
        height: 175px;
        margin-left: 10px;;
    }
   
    img{
        width: 50%;
        height: 50%;   
    }
    
    h3{
        color: #c00;
    }

    p{
        font-size: 20px;
    }

    a{
        background: #c00;
        padding: 5px;
        color: white;
        border-radius: 15px;
        text-decoration: none; 
    }
</style>