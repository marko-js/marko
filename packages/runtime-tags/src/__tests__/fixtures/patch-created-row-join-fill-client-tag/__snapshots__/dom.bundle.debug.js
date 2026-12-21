// tags/plain-let.marko
const $template$2 = "";
const $walks$2 = "";
const $value = /*@__PURE__*/ _fill("__tests__/tags/plain-let.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/3", ($scope) => _return($scope, $scope.value)));
const $input_value = $value;
function $setup$2($scope) {
	_return_change($scope, $valueChange($scope));
}
const $input$2 = ($scope, input) => $input_value($scope, input.value);
const $valueChange = ($scope) => function(next) {
	$value($scope, next);
};
_resumed["__tests__/tags/plain-let.marko/fn/$valueChange#0"] = $valueChange;
var plain_let_default = /*@__PURE__*/ _template("__tests__/tags/plain-let.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/row-list.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>+</button>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&b%b b`)("");
const $if_content__input_settled__OR__bounty__OR__t = /*@__PURE__*/ _or_setup("__tests__/tags/row-list.marko/setup/input_settled+bounty+t#9", 1, ($scope) => _text($scope["#text/0"], $scope._.t + $scope._._.bounty + $scope._._.input_settled), 2);
const $if_content__input_settled = /*@__PURE__*/ _closure_get_setup("__tests__/tags/row-list.marko/subscribe/input_settled#2", "input_settled/11", $if_content__input_settled__OR__bounty__OR__t, ($scope) => $scope._._, "__tests__/tags/row-list.marko/subscribers/input_settled#7", 0);
const $if_content__setup$1 = ($scope) => {
	$if_content__input_settled($scope);
	$if_content__bounty($scope);
	$if_content__t._($scope);
};
const $if_content__bounty = /*@__PURE__*/ _closure_get_setup("__tests__/tags/row-list.marko/subscribe/bounty#3", "bounty/12", $if_content__input_settled__OR__bounty__OR__t, ($scope) => $scope._._);
const $if_content__t = /*@__PURE__*/ _register("__tests__/tags/row-list.marko/setup/t#8", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_settled__OR__bounty__OR__t));
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup$1);
const $for_content__input_type = /*@__PURE__*/ _register("__tests__/tags/row-list.marko/setup/input_type#5", /*@__PURE__*/ _for_closure("#text/2", ($scope) => $for_content__if($scope, $scope._.input_type ? 0 : 1), 10));
const $for_content__setup = $for_content__input_type;
const $for_content__t = /*@__PURE__*/ _const("t", $if_content__t);
const $for_content__$params = $for_content__t;
const $bounty__closure = /*@__PURE__*/ _closure($if_content__bounty);
const $bounty = _var_resume("__tests__/tags/row-list.marko/var/bounty#0", /*@__PURE__*/ _const("bounty", $bounty__closure));
const $setup__script$1 = _script("__tests__/tags/row-list.marko/effect#1", ($scope) => _on($scope["#button/3"], "click", function() {
	_var_change($scope["#childScope/0"], +$scope.bounty + 1, "bounty");
}));
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
	$input_value($scope["#childScope/0"], 1);
	_var($scope, "#childScope/0", $bounty);
	$setup__script$1($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_tally$1 = ($scope, input_tally) => $for($scope, [input_tally]);
const $input$1 = ($scope, input) => {
	$input_tally$1($scope, input.tally);
	$input_type$1($scope, input.type);
	$input_settled$1($scope, input.settled);
};
const $input_type$1 = /*@__PURE__*/ _const("input_type", $for_content__input_type);
const $input_settled__closure = /*@__PURE__*/ _closure($if_content__input_settled);
const $input_settled$1 = /*@__PURE__*/ _const("input_settled", $input_settled__closure);
var row_list_default = /*@__PURE__*/ _template("__tests__/tags/row-list.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p></p><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b%c`)($walks$1);
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_tally$1($scope["#childScope/0"], []);
	$input_type$1($scope["#childScope/0"], "a");
	$input_settled$1($scope["#childScope/0"], 0);
};
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $more = /*@__PURE__*/ _fill("__tests__/template.marko/fill/more#1", /*@__PURE__*/ _fill_let("more/8", ($scope) => $if($scope, $scope.more ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#p/1"], "click", function() {
	$more($scope, true);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$more($scope, false);
	$setup__script($scope);
}
const $input_tally = ($scope, input_tally) => $input_tally$1($scope["#childScope/0"], input_tally);
const $input_type = ($scope, input_type) => $input_type$1($scope["#childScope/0"], input_type);
const $input_settled = ($scope, input_settled) => $input_settled$1($scope["#childScope/0"], input_settled);
const $input = ($scope, input) => {
	$input_tally($scope, input.tally);
	$input_type($scope, input.type);
	$input_settled($scope, input.settled);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
