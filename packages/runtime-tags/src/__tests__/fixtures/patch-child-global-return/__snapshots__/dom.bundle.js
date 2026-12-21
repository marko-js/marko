// tags/child.marko
const $setup__$global_brand = /*@__PURE__*/ _fill_global("b0", ($scope) => _return($scope, $scope.$.brand), "brand");
const $setup$1 = $setup__$global_brand;

// tags/wrapper.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<em> </em>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)("");
const $name = /*@__PURE__*/ _var_resume("c0", ($scope, name) => _text($scope.c, name));
function $setup($scope) {
	$setup$1($scope.a);
	_var($scope, 0, $name);
}

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.d);
}));
