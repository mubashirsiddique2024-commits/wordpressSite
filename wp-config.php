<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'codoo' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'nb5d_C*U(86+=V8e?IVvu9^_?TQ0#]42,Z=v_^[2 d}f%|%!Q~HZ}guINoy+n/m%' );
define( 'SECURE_AUTH_KEY',  '~<>tV{xEZs>SCx>~[U#B32yPfe}bBG}HsHK~q9U`>8A+ABJlBK%{7L4w`k?7vGk~' );
define( 'LOGGED_IN_KEY',    'mu]D!yCL+(&qt*:AOLXiNt3Pb@*Zc!5Fx./Ydo^&^=.bSk&:SJ7CjpU+WLU4VjKG' );
define( 'NONCE_KEY',        'Cl%uz<IKi;>/.nS4R=<p8#6<.ZR=`c1?tY.vL<bQd4};uV+m#^3^%wN1nQyl>l3k' );
define( 'AUTH_SALT',        '%(97BWq$;//n?Co)/ceR=rcbvnWM(eO#@n5jBmC}_&ibN<$?j=;epH48*i1[W~CT' );
define( 'SECURE_AUTH_SALT', 'ug[Y2 4IjfX?xh~!0|B*yBeY$9OCam(gYvLtt+&j,,j^JR&1X):/f.c0_zttB#*[' );
define( 'LOGGED_IN_SALT',   '.X3M_Ks#_9OHe2|D)ckXL%${*q[a[P%U.Bm2JF2};(bII_4-Xzn#lQIF?qvJ.oll' );
define( 'NONCE_SALT',       '~my=lW)p+]<cA<(X</q.](mQL9Ks3L#[p(.Uf6nhgM@?1h~NW-@O;c{t5<tK q]{' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
