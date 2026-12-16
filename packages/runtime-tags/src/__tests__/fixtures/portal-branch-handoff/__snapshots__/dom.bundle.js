// tags/modal.marko
const $template = "";
const $walks = "";
function $portal_cleanup$1($scope) {
	const el = document.body;
	if ($scope.S0 & 1) el.classList.remove("active");
}
_script("b0", ($scope) => _portal_cleanup($scope, $portal_cleanup$1));
function $setup($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup$1);
	});
}
const $input_open$1 = /*@__PURE__*/ _const(3, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "active", $scope.d));
	_return($scope, $scope.d);
});
const $input = ($scope, input) => $input_open$1($scope, input.open);
var modal_default = /*@__PURE__*/ _template("b", "", "", $setup, $input);

// tags/sibling.marko
function $portal_cleanup($scope) {
	document.body.classList.remove("active");
}
_script("c0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(document.body, "active", 1);
});
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $input_open__OR__input_show = /*@__PURE__*/ _or(5, ($scope) => $if($scope, !$scope.d && $scope.e ? 0 : 1));
const $input_open = /*@__PURE__*/ _const(3, $input_open__OR__input_show);

// template.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, 0, ($_) => $m);
const $input_show__OR__open = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.h && modal_default, ($_) => ({ open: $scope.i })));
const $open = /*@__PURE__*/ _let(8, ($scope) => {
	$input_open($scope.e, $scope.i);
	$input_show__OR__open($scope);
});
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.i);
}));
const $m = _var_resume("a0", ($scope, m) => _text($scope.d, m));
