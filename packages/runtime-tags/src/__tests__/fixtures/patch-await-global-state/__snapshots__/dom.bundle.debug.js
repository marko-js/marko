// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $count__$global_suffix = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_suffix#1", /*@__PURE__*/ _global_or(4, ($scope) => $await_promise($scope, Promise.resolve($scope.count + _debug_global_read($scope.$global, "suffix")))), "suffix");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/3", ($scope) => {
	_text($scope["#text/2"], $scope.count);
	$count__$global_suffix($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$await_content($scope);
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
