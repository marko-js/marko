// child.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let("count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	if (!_debug_el_read($scope["#button/0"]).isConnected) throw new Error("Lazy effect ran before the swap");
	console.log("connected");
});
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $await_content4__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content3__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/2", " ", " ");
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $await_content2 = /*@__PURE__*/ _await_content("#text/3", " ", " ");
const $catch_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/3", $await_content2__$params);
const $catch_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$await_content($scope);
	$await_content2($scope);
	$catch_content__await_promise($scope, resolveAfter("first", 2));
	$catch_content__await_promise2($scope, resolveAfter("caught", 6));
};
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<!><!><!><!><!>", "b%/&b%b%", $catch_content__setup);
const $await_content3 = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content3__$params);
const $try_content__setup = ($scope) => {
	$await_content3($scope);
	$try_content__await_promise($scope, rejectAfter(new Error("nope"), 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content4 = /*@__PURE__*/ _await_content("#text/1", " ", " ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content4__$params);
function $setup($scope) {
	$await_content4($scope);
	$try($scope);
	$await_promise($scope, resolveAfter("tail", 4));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
