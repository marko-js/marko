// child.marko
const $template = "<span class=child> </span>";
const $walks = "D l";
function fail() {
	throw new Error("setup failed");
}
const $message = ($scope, message) => _text($scope["#text/0"], message);
function $setup($scope) {
	$message($scope, fail());
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "D l", $setup);

// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<i>caught <!></i>", "Db%", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "<em>loading</em>");
const $try_content2__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content2__show = /*@__PURE__*/ _closure_get("show/3", ($scope) => $try_content2__if($scope, $scope._._.show ? 0 : 1), ($scope) => $scope._._, "__tests__/template.marko/subscribe/show#1");
const $try_content2__setup = $try_content2__show;
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $show__closure = /*@__PURE__*/ _closure($try_content2__show);
const $show = /*@__PURE__*/ _let("show/2", $show__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
