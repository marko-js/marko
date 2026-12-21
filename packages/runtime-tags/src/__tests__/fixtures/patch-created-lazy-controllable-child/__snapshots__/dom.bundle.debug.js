// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
let $load_Route_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:route-pg.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Route_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/tab-editor.marko
const $template$1 = "<p>sel=<!></p>";
const $walks$1 = "Db%l";
const $setup$1 = ($_) => {};
const $selected = _fill_let_change_resume("__tests__/tags/tab-editor.marko/fill/selected#0", "selected/6", ($scope) => _text($scope["#text/0"], String($scope.selected)));
const $input_tab__OR__input_tabChange = /*@__PURE__*/ _or_setup("__tests__/tags/tab-editor.marko/setup/input_tab+input_tabChange#1", 5, ($scope) => $selected($scope, $scope.input_tab, $scope.input_tabChange));
const $input_tab = /*@__PURE__*/ _const("input_tab", $input_tab__OR__input_tabChange);
const $input_tabChange = /*@__PURE__*/ _const("input_tabChange", $input_tab__OR__input_tabChange);
const $input = ($scope, input) => {
	$input_tab($scope, input.tab);
	$input_tabChange($scope, input.tabChange);
};
var tab_editor_default = /*@__PURE__*/ _template("__tests__/tags/tab-editor.marko", $template$1, $walks$1, 0, $input);

// tags/route-pg.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $tab = /*@__PURE__*/ _fill("__tests__/tags/route-pg.marko/fill/tab#2", /*@__PURE__*/ _fill_let("tab/2", ($scope) => $input_tab($scope["#childScope/0"], $scope.tab)));
const $setup__script = _script("__tests__/tags/route-pg.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$tab($scope, +$scope.tab + 1);
}));
function $setup($scope) {
	$input_tabChange($scope["#childScope/0"], $tabChange($scope));
	$tab($scope, 0);
	$setup__script($scope);
}
const $tabChange = ($scope) => (_new_tab) => $tab($scope, _new_tab);
_resumed["__tests__/tags/route-pg.marko/fn/$tabChange#0"] = $tabChange;
var route_pg_default = /*@__PURE__*/ _template("__tests__/tags/route-pg.marko", $template, $walks, $setup);

// tags/v:route-pg.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
