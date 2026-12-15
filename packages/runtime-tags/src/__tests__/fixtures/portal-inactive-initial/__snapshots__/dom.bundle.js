// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("x");
		if ($mask & 2) el.removeAttribute("data-x");
		if ($mask & 4) el.style.removeProperty("--y");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_detach($scope, el) {
	_portal_class_cleanup($scope, 1, el);
	_portal_style_cleanup($scope, 2, el);
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope.S3);
	if (el) $portal_detach($scope, el);
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $if_content__on = /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "x", $scope._.e));
	_portal_commit($scope, () => _portal_attr($scope, 0, 2, document.body, "data-x", $scope._.e && "yes"));
	_portal_commit($scope, () => _portal_style_item($scope, 0, 4, document.body, "--y", $scope._.e && "1"));
});
const $if_content__setup = ($scope) => {
	$if_content__on._($scope);
	$if_content__names._($scope);
	$if_content__css._($scope);
	$if_content__to._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
	_portal_cleanup($scope, $portal_cleanup2);
};
const $if_content__names__OR__css__OR__to = /*@__PURE__*/ _or(2, ($scope) => _portal_with($scope, $scope._.h, (el) => {
	_portal_class($scope, 1, el, $scope._.f);
	_portal_style($scope, 2, el, $scope._.g);
}, 3, $portal_detach), 2);
const $if_content__names = /*@__PURE__*/ _if_closure(0, 0, $if_content__names__OR__css__OR__to);
const $if_content__css = /*@__PURE__*/ _if_closure(0, 0, $if_content__names__OR__css__OR__to);
const $if_content__to = /*@__PURE__*/ _if_closure(0, 0, $if_content__names__OR__css__OR__to);
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $on = /*@__PURE__*/ _let(4, $if_content__on);
const $names = /*@__PURE__*/ _let(5, $if_content__names);
const $css = /*@__PURE__*/ _let(6, $if_content__css);
const $to = /*@__PURE__*/ _let(7, $if_content__to);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$on($scope, !$scope.e);
		$to($scope, $scope.e ? "#show" : "#on");
		$names($scope, $scope.e ? "active" : "");
		$css($scope, $scope.e ? "color:red" : "");
	});
	_on($scope.c, "click", function() {
		$show($scope, !$scope.d);
	});
});
