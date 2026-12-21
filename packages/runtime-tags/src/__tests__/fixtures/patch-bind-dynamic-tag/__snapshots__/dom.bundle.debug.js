// tags/child.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/tags/child.marko/fill/count#2", "count/2", ($scope) => _text($scope["#text/0"], $scope.count));
const $if_content__input_on = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_on#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__count($scope, 0, $scope._.input_on)));
const $if_content__setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_on._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<span>Seen <!></span><button>+</button>", "Db%l ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_on($scope, input.on);
};
const $input_on = /*@__PURE__*/ _const("input_on", $if_content__input_on);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, "b%c", 0, $input$1);

// tags/store.marko
const $template$1 = "";
const $walks$1 = "";
const $last = /*@__PURE__*/ _fill("__tests__/tags/store.marko/fill/last#1", /*@__PURE__*/ _fill_let("last/0", ($scope) => _return($scope, {
	last: $scope.last,
	set: $_return($scope)
})));
function $setup$1($scope) {
	$last($scope, 0);
}
const $_return = ($scope) => function(next) {
	$last($scope, next);
};
_resumed["__tests__/tags/store.marko/fn/$_return#0"] = $_return;
var store_default = /*@__PURE__*/ _template("__tests__/tags/store.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l%c`)("");
const $store = _var_resume("__tests__/template.marko/var/store#0", ($scope, store) => {
	_text($scope["#text/2"], store?.last);
	$store_set($scope, store?.set);
});
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/3");
const $input_title__OR__input_show__OR__store_set = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_title+input_show+store_set#1", 11, ($scope) => $dynamicTag($scope, $scope.input_title && child_default, ($_) => ({
	show: $scope.input_show,
	on: $scope.store_set
})), 2, "#scopeOffset/1");
const $store_set = /*@__PURE__*/ _const("store_set", $input_title__OR__input_show__OR__store_set);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $store);
}
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__OR__input_show__OR__store_set);
const $input_show = /*@__PURE__*/ _const("input_show", $input_title__OR__input_show__OR__store_set);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
