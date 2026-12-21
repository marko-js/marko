// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope["#text/0"], boom("catch"));
const $catch_content2__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content__setup);
const $catch_content2__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/2", ($scope) => $catch_content2__if($scope, $scope.open ? 0 : 1)));
const $catch_content2__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__open($scope, !$scope.open);
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__open($scope, true);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko/content#2", "<button>toggle</button><!><!>", " b%", $catch_content2__setup);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/4", ($scope) => _text($scope["#text/0"], $scope._._.input_fail ? boom("body") : "ok"), ($scope) => $scope._._);
const $try_content2__setup = $try_content2__input_fail;
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $try_content__setup = $try_content__try;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_fail($scope, input.fail);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content2__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
