// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $catch_content = _content_resume("__tests__/template.marko/content#1", "caught");
const $if_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#0", "input_title/5", ($scope) => _text($scope["#text/0"], $scope._._.input_title), ($scope) => $scope._._);
const $if_content__setup = $if_content__input_title;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $try_content__setup = ($scope) => $try_content__if($scope, globalThis.__PATCH_TRY_BRANCH_SHOWN__ ? 0 : 1);
const $input_title__closure = /*@__PURE__*/ _closure($if_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$input_title__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
