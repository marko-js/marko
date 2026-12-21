// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><button> </button><!><!></main></body></html>";
const $walks = "DbE D l%b%n";
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("a", 1));
};
const $count = /*@__PURE__*/ _let("count/4", ($scope) => _text($scope["#text/1"], $scope.count));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/3", " ", " ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/3", $await_content2__$params);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$await_content2($scope);
	$count($scope, 0);
	$try($scope);
	$await_promise($scope, resolveAfter("b", 2));
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
