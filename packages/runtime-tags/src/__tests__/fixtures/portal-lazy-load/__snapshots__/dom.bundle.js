// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_n.mjs"));
const $if_content__n = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $load_Child_tag_input_n($scope.b, $scope._.f));
const $if_content__setup = ($scope) => {
	$if_content__n._($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $n = /*@__PURE__*/ _let(5, ($scope) => {
	_portal_with($scope, "#slot", (el) => _portal_attr($scope, 0, 1, el, "data-page", $scope.f), 1);
	$if_content__n($scope);
});
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $show = /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.b, "click", function() {
		$n($scope, +$scope.f + 1);
	});
	_on($scope.c, "click", function() {
		$show($scope, !$scope.g);
	});
});

// child.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("lazy-open");
	el.style.removeProperty("--child");
	if ($scope.S0 & 1) el.removeAttribute("data-n");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope.S2);
	if (el) {
		if ($scope.S1 & 1) el.removeAttribute("data-child");
	}
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	document.documentElement.removeAttribute("data-lazy");
}
_script("a3", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $portal_content__input_n = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.g), 0, "a1");
const $portal = /*@__PURE__*/ _portal("<div class=lazy-modal>Lazy <!></div>", "Db%", $portal_content__input_n);
function $setup($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_attr_class_names(document.body, "lazy-open", 1);
		_portal_style_add(document.body, "--child", "1");
		$portal($scope, document.body);
	});
	_portal_with($scope, "#slot", (el) => _portal_cleanup($scope, $portal_cleanup2), 2);
	_portal_commit($scope, () => {
		_portal_claim(document.documentElement);
		_portal_cleanup($scope, $portal_cleanup3);
		_attr(document.documentElement, "data-lazy", "yes");
	});
}
const $input_n__closure = /*@__PURE__*/ _closure($portal_content__input_n);
const $input_n = /*@__PURE__*/ _const(6, ($scope) => {
	_portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-n", $scope.g));
	_portal_with($scope, "#slot", (el) => _portal_attr($scope, 1, 1, el, "data-child", $scope.g), 2);
	$input_n__closure($scope);
});

// v:child.marko.setup.js
const _ = [
	"",
	"",
	$setup
];
