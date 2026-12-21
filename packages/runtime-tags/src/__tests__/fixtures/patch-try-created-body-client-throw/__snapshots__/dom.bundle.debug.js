// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("body"));
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content2__setup);
const $try_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/2", ($scope) => $try_content__if($scope, $scope.open ? 0 : 1)));
const $try_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__open($scope, !$scope.open);
}));
const $try_content__setup = ($scope) => {
	$try_content__open($scope, true);
	$try_content__setup__script($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<button>toggle</button><!><!>", " b%", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
