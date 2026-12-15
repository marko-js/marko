// child.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("lazy-open");
	el.style.removeProperty("--child");
	if ($scope["Portal:0"] & 1) el.removeAttribute("data-n");
}
_script("__tests__/child.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:2"]);
	if (el) {
		if ($scope["Portal:1"] & 1) el.removeAttribute("data-child");
	}
}
_script("__tests__/child.marko_0_#portal_resume#2/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.documentElement;
	el.removeAttribute("data-lazy");
}
_script("__tests__/child.marko_0_#portal_resume#3/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $portal_content__input_n = /*@__PURE__*/ _closure_get("input_n/7", ($scope) => _text($scope["#text/0"], $scope._.input_n), 0, "__tests__/child.marko_1_input_n#0:6/subscribe");
const $portal_content__setup = $portal_content__input_n;
const $portal = /*@__PURE__*/ _portal("<div class=lazy-modal>Lazy <!></div>", "Db%", $portal_content__setup);
function $setup($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(document.body, "lazy-open");
		_portal_style_add(document.body, "--child", "1");
		$portal($scope, document.body);
	});
	_portal_with($scope, "#slot", (el) => _portal_cleanup($scope, $portal_cleanup2), 2);
	_portal_commit($scope, () => {
		_portal_claim(document.documentElement);
		_portal_cleanup($scope, $portal_cleanup3);
		_debug_portal_attr_add(document.documentElement, "data-lazy", "yes");
	});
}
const $input_n__closure = /*@__PURE__*/ _closure($portal_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", ($scope) => {
	_portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-n", $scope.input_n));
	_portal_with($scope, "#slot", (el) => _portal_attr($scope, 1, 1, el, "data-child", $scope.input_n), 2);
	$input_n__closure($scope);
});
const $input = ($scope, input) => $input_n($scope, input.n);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", "", "", $setup, $input);

// template.marko
const $template = "<div id=slot></div><!><button id=inc>+</button><button id=toggle>Toggle</button>";
const $walks = "b%b b b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("root");
	el.style.removeProperty("--base");
	el.removeAttribute("data-root");
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		if ($scope["Portal:0"] & 1) el.removeAttribute("data-page");
	}
}
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_n.mjs"));
const $if_content__n = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $load_Child_tag_input_n($scope["#childScope/1"], $scope._.n));
const $if_content__setup = ($scope) => {
	$if_content__n._($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $n = /*@__PURE__*/ _let("n/5", ($scope) => {
	_portal_with($scope, "#slot", (el) => _portal_attr($scope, 0, 1, el, "data-page", $scope.n), 1);
	$if_content__n($scope);
});
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/6", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
	_on($scope["#button/2"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "root");
	_portal_style_add(document.body, "--base", "1");
	_debug_portal_attr_add(document.body, "data-root", "yes");
	_portal_with($scope, "#slot", (el) => _portal_cleanup($scope, $portal_cleanup2), 1);
	$n($scope, 1);
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	"",
	"",
	$setup
];
