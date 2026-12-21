// tags/keeper.marko
const $template$2 = "<button class=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/keeper.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keeper.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keeper.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/card.marko
const $K_content__walks = "b%c";
const $K_content__template = "<!><!><!>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__setup = ($scope) => $scope["#childScope/0"]._ = $scope._;
const $await_content__$params = ($scope, x) => $K_content__x($scope["#childScope/0"], x);
const $xKeeperdiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $xKeeperdiv_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_content#2", "input_content/5", ($scope) => $xKeeperdiv_content__dynamicTag($scope, $scope._._.input_content), ($scope) => $scope._._, "__tests__/tags/card.marko/subscribers/input_content#3", 0);
const $xKeeperdiv_content__setup = $xKeeperdiv_content__input_content;
const $xKeeperdiv_content = /*@__PURE__*/ _content("__tests__/tags/card.marko/content#1", "<!><!><!>", "b%", $xKeeperdiv_content__setup);
_content_closures_resume($xKeeperdiv_content);
const $K_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $xKeeperdiv_content);
const $K_content__x = ($scope, x) => $K_content__dynamicTag($scope, x ? keeper_default : "div");
const $K_content__$params = ($scope, $params2) => $K_content__$temp($scope, $params2[0]);
const $K_content__$temp = ($scope, $temp) => $K_content__x($scope, $temp.x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($K_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($K_content__walks), $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_p$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_p$1($scope, input.p);
};
const $input_content__closure = /*@__PURE__*/ _closure($xKeeperdiv_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = ($_) => {};
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#3", 0);
const $inputonCarddiv_content__setup = $inputonCarddiv_content__input_note;
const $inputonCarddiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<em> </em>", "D ", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonCarddiv_content);
const $input_on__OR__input_p = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_p#2", 5, ($scope) => $dynamicTag($scope, $scope.input_on ? card_default : "div", ($_) => ({ p: $scope.input_on && $scope.input_p })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_p);
const $input_p = /*@__PURE__*/ _const("input_p", $input_on__OR__input_p);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_p($scope, input.p);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", 0, $input);
