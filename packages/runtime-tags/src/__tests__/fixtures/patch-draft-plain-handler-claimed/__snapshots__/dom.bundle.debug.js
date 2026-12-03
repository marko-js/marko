// template.marko
const $template = "<a href=/next class=next> </a><a href=#top class=top>top</a><button>fifty</button>";
const $walks = " D l b b";
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#7/fill", "page/7", ($scope) => _text($scope["#text/1"], $scope.page));
const $input_page = $page;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/0"], "click", function() {
		$page($scope, $scope.page + 1);
	});
	_on($scope["#a/2"], "click", function() {
		$page($scope, 100);
	});
	_on($scope["#button/3"], "click", function() {
		$page($scope, 50);
	});
});
const $setup = $setup__script;
const $input = ($scope, input) => $input_page($scope, input.page);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
