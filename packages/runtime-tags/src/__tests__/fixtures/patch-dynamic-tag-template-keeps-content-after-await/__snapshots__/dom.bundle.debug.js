// tags/later.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__Content = /*@__PURE__*/ _register("__tests__/tags/later.marko/setup/Content#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.Content)));
const $if_content__setup = $if_content__Content;
const $await_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $await_content__open = /*@__PURE__*/ _fill("__tests__/tags/later.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/4", ($scope) => $await_content__if($scope, $scope.open ? 0 : 1)));
const $await_content__setup__script = _script("__tests__/tags/later.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__open($scope, !$scope.open);
}));
const $await_content__setup = ($scope) => {
	$await_content__open($scope, false);
	$await_content__setup__script($scope);
};
const $await_content__Content = /*@__PURE__*/ _const("Content", $if_content__Content);
const $await_content__$params = $await_content__Content;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button>open</button><!><!>", " b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_content = ($scope, input_content) => $await_promise($scope, Promise.resolve(input_content));
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var later_default = /*@__PURE__*/ _template("__tests__/tags/later.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputonLaterdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/5", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#2", 0);
const $inputonLaterdiv_content__setup = $inputonLaterdiv_content__input_note;
const $inputonLaterdiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $inputonLaterdiv_content__setup);
_content_closures_resume($inputonLaterdiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonLaterdiv_content);
const $input_on = ($scope, input_on) => $dynamicTag($scope, input_on ? later_default : "div");
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonLaterdiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
