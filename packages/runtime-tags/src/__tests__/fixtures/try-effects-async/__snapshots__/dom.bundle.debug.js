// template.marko
const $template = "<button>inc</button><div></div><!><!>";
const $walks = " b b%c";
const $await_content__value = ($scope, value) => _text($scope["#text/0"], value > 1 ? (() => {
	throw new Error("ERROR!");
})() : value);
const $await_content__$params = $await_content__value;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err);
const $catch_content = _content_resume("__tests__/template.marko/content#4", " ", " ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "LOADING...");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "Async: <!>", "b%");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__clickCount__script = _script("__tests__/template.marko/effect/clickCount#1", ($scope) => _debug_el_read($scope._["#div/1"]).textContent = $scope._.clickCount);
const $try_content__clickCount = /*@__PURE__*/ _closure_get("clickCount/4", ($scope) => {
	$try_content__await_promise($scope, resolveAfter($scope._.clickCount));
	$try_content__clickCount__script($scope);
}, 0, "__tests__/template.marko/subscribe/clickCount#2");
const $try_content__setup = ($scope) => {
	$try_content__clickCount($scope);
	$await_content($scope);
};
const $clickCount__closure = /*@__PURE__*/ _closure($try_content__clickCount);
const $clickCount = /*@__PURE__*/ _let("clickCount/3", $clickCount__closure);
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$clickCount($scope, +$scope.clickCount + 1);
}));
function $setup($scope) {
	$clickCount($scope, 0);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
