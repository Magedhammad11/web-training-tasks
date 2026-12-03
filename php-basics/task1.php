<?php
$username = "maged";
$nakename = "hammad";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>php page <?php echo $username ?></title>
</head>
<body>
    <!-- //user define variacles -->
    <div>welcome <?php echo $username ?></div>
    <div><?php echo $username ?> your score 1000 point</div>
    <div>
        <?php 
            include("scor.php");
             echo '<br>';
            print_r($username);
        ?>
    </div>
         <?php
        print_r($nakename); 
        echo '<br>'
    ?> 
    
    <!-- //----------------------------------

    //-----------------------------------
     /*
    --pre-defined variables
    --search
    --php pre-defined variables
    */  -->
         <?php echo $_GET["username"];?> 
        <form action="" method="get">
            <input type="text" name="username">
            <input type="submit" value="Submit">
        </form>
    <!-- ------------------------------------------ -->


     <!-- ---constants
       --that value cannot durig the excution
       --constants always uppercase -->
       

</body>
</html>