// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $if_content__title = /*@__PURE__*/ _register("__tests__/template.marko/setup/title#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.title)));
const $if_content__setup = $if_content__title;
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $await_content__setup = ($scope) => $await_content__if($scope, globalThis.__PATCH_AWAIT_BRANCH_SHOWN__ ? 0 : 1);
const $await_content__title = /*@__PURE__*/ _const("title", $if_content__title);
const $await_content__$params = $await_content__title;
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_title = ($scope, input_title) => {
	_attr_class($scope["#main/0"], input_title);
	$await_promise($scope, resolveAfter(input_title, 1));
};
const $setup = $await_content;
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
