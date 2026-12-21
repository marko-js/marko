// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope["#text/0"], boom("catch"));
const $catch_content__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content__setup);
const $catch_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/2", ($scope) => $catch_content__if($scope, $scope.open ? 0 : 1)));
const $catch_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content__open($scope, !$scope.open);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__open($scope, true);
	$catch_content__setup__script($scope);
};
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<button>toggle</button><!><!>", " b%", $catch_content__setup);
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/4", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("body") : "ok"));
const $try_content__setup = $try_content__input_fail;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_fail($scope, input.fail);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
