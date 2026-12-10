// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content = _content_resume("__tests__/template.marko_5*content", "caught");
const $if_content3__setup = ($scope) => _text($scope["#text/0"], boom("outside"));
const $if_content2__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = _fill_let_resume("__tests__/template.marko_3_open#1/fill", "open/1", ($scope) => $if_content2__if($scope, $scope.open ? 0 : 1));
const $if_content2__setup = ($scope) => $if_content2__open($scope, true);
const $if_content__input_title = /*@__PURE__*/ _closure_get("input_title/6", ($scope) => _text($scope["#text/0"], $scope._._.input_title), "__tests__/template.marko_2_input_title#0:5/subscribe", ($scope) => $scope._._);
const $if_content__setup = $if_content__input_title;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $try_content__setup = ($scope) => $try_content__if($scope, globalThis.__PATCH_TRY_LATER_SHOWN__ ? 0 : 1);
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($if_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
