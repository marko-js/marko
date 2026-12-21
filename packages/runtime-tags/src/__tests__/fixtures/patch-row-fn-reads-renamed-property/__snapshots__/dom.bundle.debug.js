// tags/card.marko
const $template$1 = "<button class=open>open</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $Card_content__greet = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/greet#3", "greet/6", ($scope) => _text($scope["#text/0"], $scope._.greet()), 0, "__tests__/template.marko/subscribers/greet#5", 0);
const $Card_content__setup = $Card_content__greet;
const $Card_content = _content_resume("__tests__/template.marko/content#2", "<i> </i>", "D ", $Card_content__setup);
const $for_content__greet__closure = /*@__PURE__*/ _closure($Card_content__greet);
const $for_content__greet = /*@__PURE__*/ _const("greet", $for_content__greet__closure);
const $for_content__name = ($scope) => $for_content__greet($scope, $greet($scope));
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$selected($scope._, $scope.user_name);
}));
const $for_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $Card_content($scope));
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, user) => $for_content__user_name($scope, user.name);
const $for_content__user_name = /*@__PURE__*/ _const("user_name", ($scope) => $for_content__name($scope, $scope.user_name));
const $selected = _let("selected/5", ($scope) => _text($scope["#text/1"], $scope.selected));
function $setup($scope) {
	$selected($scope, "");
}
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<button class=select>select</button>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1), $for_content__setup, $for_content__$params);
const $input_users = ($scope, input_users) => $for($scope, [input_users, "id"]);
const $input = ($scope, input) => $input_users($scope, input.users);
const $greet = ($scope) => () => `Hi ${$scope.user_name}`;
_resumed[_filled_id("__tests__/template.marko/fn/$greet#0 user_name")] = $greet;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
