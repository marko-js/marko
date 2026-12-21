// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content2__x__OR__$rest = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.x + ":" + Object.keys($scope._.$rest).join("+")));
const $if_content2__x = /*@__PURE__*/ _register("__tests__/template.marko/setup/x#4", /*@__PURE__*/ _if_closure("#text/3", 0, $if_content2__x__OR__$rest));
const $if_content2__setup = ($scope) => {
	$if_content2__x._($scope);
	$if_content2__$rest._($scope);
};
const $if_content2__$rest = /*@__PURE__*/ _register("__tests__/template.marko/setup/rest#5", /*@__PURE__*/ _if_closure("#text/3", 0, $if_content2__x__OR__$rest));
const $if_content__rest = /*@__PURE__*/ _register("__tests__/template.marko/setup/rest#3", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._["#LoopKey"] + ":" + Object.keys($scope._.rest).join("+"))));
const $if_content__setup = $if_content__rest;
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content__setup);
const $for_content__if2 = /*@__PURE__*/ _if("#text/3", "<i> </i>", "D ", $if_content2__setup);
const $for_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/7", ($scope) => {
	$for_content__if($scope, $scope.open ? 0 : 1);
	$for_content__if2($scope, !$scope.open ? 0 : 1);
}));
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__open($scope, !$scope.open);
}));
const $for_content__setup = ($scope) => {
	_text($scope["#text/1"], $scope["#LoopKey"]);
	$for_content__open($scope, true);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, item) => $for_content__item($scope, item);
const $for_content__item = ($scope, item) => {
	$for_content__rest($scope, (({ id, ...rest }) => rest)(item || {}));
	$for_content__$rest($scope, (({ x, ...$rest }) => $rest)(item || {}));
	$for_content__x($scope, item?.x);
};
const $for_content__rest = /*@__PURE__*/ _const("rest", $if_content__rest);
const $for_content__$rest = /*@__PURE__*/ _const("$rest", $if_content2__$rest);
const $for_content__x = /*@__PURE__*/ _const("x", $if_content2__x);
const $for = /*@__PURE__*/ _for_of("#text/0", "<button> </button><!><!><!>", " D l%b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
