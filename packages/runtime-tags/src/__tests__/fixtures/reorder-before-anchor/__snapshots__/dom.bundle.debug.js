// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $await_content2__$params = ($scope, text) => _text($scope["#text/0"], text);
const $await_content__count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/2"], $scope.count));
const $await_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__count($scope, +$scope.count + 1);
}));
const $await_content__setup = ($scope) => {
	$await_content__count($scope, 0);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, text) => _text($scope["#text/1"], text);
const $placeholder_content = _content_resume("__tests__/template.marko/content#0", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button><!> <!></button>", " D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<a> </a>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
function $setup($scope) {
	$await_content2($scope);
	$try($scope);
	$await_promise($scope, resolveAfter("later", 3));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
