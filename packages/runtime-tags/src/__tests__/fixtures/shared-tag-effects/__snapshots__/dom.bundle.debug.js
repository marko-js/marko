// tags/ticker.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $shared_content__n = /*@__PURE__*/ _let("n/0", ($scope) => _return($scope, $scope.n));
const $shared_content__setup__script = _script("__tests__/tags/ticker.marko_1", ($scope) => $shared_content__n($scope, 1));
const $shared_content__setup = ($scope) => {
	$shared_content__n($scope, 0);
	$shared_content__setup__script($scope);
};
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/ticker.marko_0_n#3/var", ($_) => $n, 0, 0, $shared_content__setup);
const $n = _shared_var_resume("__tests__/tags/ticker.marko_0_n#3/var", ($scope, n) => _text($scope["#text/0"], n), "#shared/1");
const $setup$1 = $shared;
var ticker_default = /*@__PURE__*/ _template("__tests__/tags/ticker.marko", $template$1, "D l", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}<!>${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&%b/${_w1}&`)("D l", "D l");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "late");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$await_content($scope);
	$setup$1($scope["#childScope/2"]);
	$await_promise($scope, resolveAfter(0, 1));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
