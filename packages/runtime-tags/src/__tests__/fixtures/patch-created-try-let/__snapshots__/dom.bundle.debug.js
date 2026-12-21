// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $catch_content = _content_resume("__tests__/template.marko/content#1", "caught");
const $try_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/2", ($scope) => _text($scope["#text/1"], $scope.open ? "close" : "open")));
const $try_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__open($scope, !$scope.open);
}));
const $try_content__setup = ($scope) => {
	$try_content__open($scope, false);
	$try_content__setup__script($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<button> </button>", " D ", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
