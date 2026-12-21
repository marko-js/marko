// template.marko
const $template = "<!><!><!>";
const $walks = "b%/&c";
let $load_Item_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:item.marko.setup.mjs"));
function $setup($scope) {
	$load_Item_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// item.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $catch_content = _content_resume("__tests__/item.marko/content#2", "Offline");
const $try_content__n = /*@__PURE__*/ _closure_get("n/4", ($scope) => _text($scope["#text/0"], $scope._.n), 0, "__tests__/item.marko/subscribe/n#1");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "Online");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $try_content__setup = ($scope) => {
	$try_content__n($scope);
	$await_content($scope);
	$try_content__await_promise($scope, Promise.reject(new Error("offline")));
};
const $n__closure = /*@__PURE__*/ _closure($try_content__n);
const $n = /*@__PURE__*/ _let("n/3", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$n__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p><!><!>", "D l%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/item.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
var item_default = /*@__PURE__*/ _template("__tests__/item.marko", $template, $walks, $setup);

// v:item.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
