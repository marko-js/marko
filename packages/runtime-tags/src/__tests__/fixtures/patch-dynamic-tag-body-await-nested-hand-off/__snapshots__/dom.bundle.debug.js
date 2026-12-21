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
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $await_content2__c__OR__y = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/c+y#6", 3, ($scope) => $await_content2__dynamicTag($scope, $scope.y ? keeper_default : "div", ($_) => ({ content: $scope._.c })));
const $await_content2__c = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/c#2", "c/7", $await_content2__c__OR__y);
const $await_content2__setup = $await_content2__c;
const $await_content2__y = /*@__PURE__*/ _const("y", $await_content2__c__OR__y);
const $await_content2__$params = $await_content2__y;
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__input_p = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_p#0", "input_p/5", ($scope) => $await_content__await_promise($scope, $scope._.input_p));
const $await_content__setup = ($scope) => {
	$await_content__input_p($scope);
	$await_content__input_content($scope);
	$await_content2($scope);
};
const $await_content__c__closure = /*@__PURE__*/ _closure($await_content2__c);
const $await_content__c = /*@__PURE__*/ _const("c", $await_content__c__closure);
const $await_content__input_content__OR__x = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/input_content+x#4", 3, ($scope) => $await_content__c($scope, $scope.x && $scope._.input_content));
const $await_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_content#1", "input_content/6", $await_content__input_content__OR__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__input_content__OR__x);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_p__closure = /*@__PURE__*/ _closure($await_content__input_p);
const $input_p$1 = /*@__PURE__*/ _const("input_p", ($scope) => {
	$await_promise($scope, $scope.input_p);
	$input_p__closure($scope);
});
const $input$1 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_content($scope, input.content);
};
const $input_content__closure = /*@__PURE__*/ _closure($await_content__input_content);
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
