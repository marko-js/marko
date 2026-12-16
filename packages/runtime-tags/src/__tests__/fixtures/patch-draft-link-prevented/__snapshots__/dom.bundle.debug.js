// template.marko
const $template = "<a href=/next class=stay>stay</a><a href=/next class=go>go</a><p> </p>";
const $walks = " b bD l";
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#6/fill", "page/6", ($scope) => _text($scope["#text/2"], $scope.page));
const $input_page = $page;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/0"], "click", function(ev) {
		ev.preventDefault();
		$page($scope, $scope.page + 1);
		$page($scope, $scope.page + 1);
	});
	_on($scope["#a/1"], "click", function() {
		$page($scope, $scope.page + 1);
	});
});
const $setup = $setup__script;
const $input = ($scope, input) => $input_page($scope, input.page);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
