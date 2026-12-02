<script></script>

<template>
    <div class="container">
        <h1>Une question ?</h1>
        <form action="">
            <label for="fname">Nom</label>
            <input type="text"id="fname"name="firstname" placeholder="Votre nom" required />

            <label for="lname">Prenom</label>
            <input type="text"id="lname"name="lastname" placeholder="Votre prenom" required />

            <label for="message">Message</label>
            <textarea name="message" id="message" placeholder="Posez-nous votre question" required></textarea>
            <div class="btn">
             <button>Envoyer</button>
            </div>
        </form>
        
    </div>
    
</template>

<style scoped>

    .container{
        border: 1px solid red;
        border: none;
        width: 500px;
        position: absolute;
        left: 450px;
        top: 80px;
        background: rgba(255,255,255,0.8);
        padding: 20px;
        border-radius: 10px;    
    }

    .container h1{
        text-align: center;
    }

    form{
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    label{
        font-size: 20px;
        text-align: center;
    }

    input{
        width: 500px;
        background-color: white;
        height: 28px;
        outline: none;
        transition: .3s;
        border-bottom: 1px solid rgba(0, 255, 255, 0.7);
        border-radius: 20px;
    }

    

    textarea{
        background-color: white;
        height: 150px;
        width: 500px;
        outline: none;
        margin-top: 18px;
        resize: none;
        border-radius: 15px;
    }

    .btn { 
        position: relative;
        left: 188px;
    }

    button{
        background-color: brown;
        color: white;
        width: 100px;
        border: 1px solid brown;
        border-radius: 10px;
        border: none;
        cursor: pointer;
    }

    button:hover{
        color: black;
    }
</style>

