// tags/plain-let.marko
const $value = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(3, ($scope) => _return($scope, $scope.d)));
const $input_value = $value;
function $setup$1($scope) {
	_return_change($scope, $valueChange($scope));
}
const $valueChange = ($scope) => function(next) {
	$value($scope, next);
};
_resumed.b0 = $valueChange;

// tags/row-list.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>+</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b%b b`)("");
const $if_content__input_settled__OR__bounty__OR__t = /*@__PURE__*/ _or_setup("c9", 1, ($scope) => _text($scope.a, $scope._.c + $scope._._.j + $scope._._.i), 2);
const $if_content__input_settled = /*@__PURE__*/ _closure_get_setup("c2", 11, $if_content__input_settled__OR__bounty__OR__t, ($scope) => $scope._._, "c7", 0);
const $if_content__setup$1 = ($scope) => {
	$if_content__input_settled($scope);
	$if_content__bounty($scope);
	$if_content__t._($scope);
};
const $if_content__bounty = /*@__PURE__*/ _closure_get_setup("c3", 12, $if_content__input_settled__OR__bounty__OR__t, ($scope) => $scope._._);
const $if_content__t = /*@__PURE__*/ _register("c8", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_settled__OR__bounty__OR__t));
const $for_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content__setup$1);
const $for_content__input_type = /*@__PURE__*/ _register("c5", /*@__PURE__*/ _for_closure(2, ($scope) => $for_content__if($scope, $scope._.h ? 0 : 1), 10));
const $for_content__setup = $for_content__input_type;
const $for_content__$params = /* @__PURE__ */ _const(2, $if_content__t);
const $bounty = _var_resume("c0", /*@__PURE__*/ _const(9, /* @__PURE__ */ _closure($if_content__bounty)));
const $setup__script$1 = _script("c1", ($scope) => _on($scope.d, "click", function() {
	_var_change($scope.a, +$scope.j + 1);
}));
function $setup($scope) {
	$setup$1($scope.a);
	$input_value($scope.a, 1);
	_var($scope, 0, $bounty);
	$setup__script$1($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed(2, "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_tally = ($scope, input_tally) => $for($scope, [input_tally]);
const $input_type = /*@__PURE__*/ _const(7, $for_content__input_type);
const $input_settled__closure = /*@__PURE__*/ _closure($if_content__input_settled);
const $input_settled = /*@__PURE__*/ _const(8, $input_settled__closure);

// template.marko
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$input_tally($scope.a, []);
	$input_type($scope.a, "a");
	$input_settled($scope.a, 0);
};
const $if = /*@__PURE__*/ _if(2, /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks), $if_content__setup);
const $more = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => $if($scope, $scope.i ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$more($scope, true);
}));
