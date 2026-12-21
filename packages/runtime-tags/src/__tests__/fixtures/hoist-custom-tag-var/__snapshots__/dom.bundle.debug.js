// tags/child.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
function $setup$2($scope) {
	_return($scope, $_return($scope));
}
const $_return = ($scope) => () => (html) => _debug_el_read($scope["#div/0"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, " b", /*@__PURE__*/ _debug_return_setup($setup$2));

// tags/thing.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_value__script = _script("__tests__/tags/thing.marko/effect/input_value#0", ($scope) => $scope.input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__script);
const $input$1 = ($scope, input) => $input_value($scope, input.value);
var thing_default = /*@__PURE__*/ _template("__tests__/tags/thing.marko", "", "", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!><!><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `b%/${_w0}&b%b%b%b%c`)("");
const $setHtml4_getter = /*@__PURE__*/ _hoist("setHtml4", "BranchScopes:#text/5");
const $if_content6__setHtml = /*@__PURE__*/ _const("setHtml4", ($scope) => _debug_assert_hoist($scope.setHtml4));
const $if_content6__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content6__setHtml);
};
const $if_content5__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => $setHtml3_getter($scope._)()("Hello world"));
const $if_content5__setup = $if_content5__setup__script;
const $setHtml3_getter = /*@__PURE__*/ _hoist("setHtml3", "BranchScopes:#text/3");
const $if_content4__setHtml = /*@__PURE__*/ _const("setHtml3", ($scope) => _debug_assert_hoist($scope.setHtml3));
const $if_content4__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content4__setHtml);
};
const $setHtml2_getter = /*@__PURE__*/ _hoist("setHtml2", "BranchScopes:#text/2");
const $if_content3__setHtml = /*@__PURE__*/ _const("setHtml2", ($scope) => _debug_assert_hoist($scope.setHtml2));
const $if_content3__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content3__setHtml);
};
const $setHtml_getter = _hoist_resume("__tests__/template.marko/getter/setHtml#0", "setHtml", "BranchScopes:#text/0", "BranchScopes:#text/0");
const $if_content2__setHtml = /*@__PURE__*/ _const("setHtml", ($scope) => _debug_assert_hoist($scope.setHtml));
const $if_content2__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content2__setHtml);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.input_show ? 0 : 1));
const $if_content__setup = $if_content__input_show;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = /*@__PURE__*/ _const("input_show", ($scope) => {
	$if($scope, $scope.input_show ? 0 : 1);
	$if_content__input_show($scope);
});
const $if2 = /*@__PURE__*/ _if("#text/2", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $if_content3__setup);
const $if3 = /*@__PURE__*/ _if("#text/3", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $if_content4__setup);
const $if4 = /*@__PURE__*/ _if("#text/4", 0, 0, $if_content5__setup);
const $if5 = /*@__PURE__*/ _if("#text/5", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $if_content6__setup);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	$setHtml_getter($scope)()("Hello world");
	$setHtml2_getter($scope)()("Hello world");
	$setHtml4_getter($scope)?.()("Hello world");
});
function $setup($scope) {
	$input_value($scope["#childScope/1"], $setHtml_getter($scope));
	$if2($scope, true ? 0 : 1);
	$if3($scope, true ? 0 : 1);
	$if4($scope, true ? 0 : 1);
	$if5($scope, true ? 0 : 1);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
