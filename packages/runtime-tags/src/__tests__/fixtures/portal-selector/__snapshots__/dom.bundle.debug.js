// template.marko
const $template = "<button id=go>go</button><div id=a></div><div id=b></div><!><aside id=first></aside><aside id=second></aside>";
const $walks = " d%d";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		el.classList.remove("taken");
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		el.classList.remove("taken");
	}
}
const $if_content__portal = /*@__PURE__*/ _portal("<span>modal</span>");
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _portal_with($scope, "div:not(.taken)", (el) => _portal_on($scope, 0, el, "click", function(e, el) {
	el.setAttribute("data-hit", "yes");
}), 1));
const $if_content__setup = ($scope) => {
	_portal_with($scope, "div:not(.taken)", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(el, "taken");
		$if_content__portal($scope, el);
	}, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/3", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, !$scope.open);
	});
	_portal_with($scope, "aside:not(.taken)", (el) => _portal_on($scope, 0, el, "click", function(e, el) {
		el.setAttribute("data-hit", "yes");
	}), 1);
});
function $setup($scope) {
	_portal_with($scope, "aside:not(.taken)", (el) => {
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_class_add(el, "taken");
	}, 1);
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
