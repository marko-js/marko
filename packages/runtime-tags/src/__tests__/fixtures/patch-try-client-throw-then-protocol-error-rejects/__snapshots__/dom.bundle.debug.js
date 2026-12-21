// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content2 = _content_resume("__tests__/template.marko/content#3", "caught");
const $if_content3__setup = ($scope) => _text($scope["#text/0"], boom("branch"));
const $if_content2__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = _fill_resume("__tests__/template.marko/fill/open#8", /*@__PURE__*/ _fill_let("open/1", ($scope) => $if_content2__if($scope, $scope.open ? 0 : 1)));
const $if_content2__setup = ($scope) => $if_content2__open($scope, true);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<i> </i>", "D ", 0, $catch_content__$params);
const $if_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#1", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._._.input_title), ($scope) => $scope._._);
const $if_content__setup = $if_content__input_title;
const $try_content2__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $try_content2__setup = ($scope) => $try_content2__if($scope, globalThis.__PATCH_TRY_THROW_SHOWN__ ? 0 : 1);
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#0", "input_show/6", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1));
const $try_content__setup = $try_content__input_show;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
function $setup($scope) {
	$try($scope);
	$try2($scope);
}
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_title__closure = /*@__PURE__*/ _closure($if_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
