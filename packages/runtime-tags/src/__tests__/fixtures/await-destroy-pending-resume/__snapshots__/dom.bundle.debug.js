// template.marko
const $template = "<button>next</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, data) => _text($scope["#text/0"], data);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/3", ($scope) => $try_content__await_promise($scope, resolveAfter($scope._._.value, 3)), ($scope) => $scope._._, "__tests__/template.marko/subscribe/value#1");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let("value/2", ($scope) => {
	$if($scope, $scope.value < 2 ? 0 : 1);
	$value__closure($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, +$scope.value + 1);
}));
function $setup($scope) {
	$value($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
