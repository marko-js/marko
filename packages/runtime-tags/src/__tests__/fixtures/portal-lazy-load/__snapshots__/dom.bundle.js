// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_n.mjs"));
const $if_content__n = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $load_Child_tag_input_n($scope.b, $scope._.d));
const $if_content__setup = ($scope) => {
	$if_content__n._($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $n = /*@__PURE__*/ _let(3, $if_content__n);
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.b, "click", function() {
		$n($scope, +$scope.d + 1);
	});
	_on($scope.c, "click", function() {
		$show($scope, !$scope.e);
	});
});

// child.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("lazy-open");
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-n");
		$scope.S0 = 0;
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__input_n = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._.e), 0, "a1");
const $portal = /*@__PURE__*/ _portal(1, "<div class=lazy-modal>Lazy <!></div>", "Db%", $portal_content__input_n);
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_class_add(document.body, "lazy-open");
	$portal($scope, document.body);
}
const $input_n__closure = /*@__PURE__*/ _closure($portal_content__input_n);
const $input_n = /*@__PURE__*/ _const(4, ($scope) => {
	_portal_attr($scope, 0, 1, document.body, "data-n", $scope.e);
	$input_n__closure($scope);
});

// v:child.marko.setup.js
const _ = [
	"",
	"",
	$setup
];
