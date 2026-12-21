// template.marko
const $template = "<button>reject</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, text) => _text($scope["#text/0"], text);
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get("value/3", ($scope) => $try_content2__await_promise($scope, $scope._._.value), ($scope) => $scope._._, "__tests__/template.marko/subscribe/value#1");
const $try_content2__setup = ($scope) => {
	$try_content2__value($scope);
	$await_content($scope);
};
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $value__closure = /*@__PURE__*/ _closure($try_content2__value);
const $value = /*@__PURE__*/ _let("value/2", $value__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, rejectAfter(new Error("client"), 2));
}));
function $setup($scope) {
	$value($scope, resolveAfter("document", 1));
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
