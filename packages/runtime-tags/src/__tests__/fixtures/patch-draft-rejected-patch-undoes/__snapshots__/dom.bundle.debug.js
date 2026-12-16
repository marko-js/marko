// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#5/fill", "page/5", ($scope) => _text($scope["#text/1"], $scope.page));
const $input_page = $page;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$page($scope, $scope.page + 1);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_page($scope, input.page);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
