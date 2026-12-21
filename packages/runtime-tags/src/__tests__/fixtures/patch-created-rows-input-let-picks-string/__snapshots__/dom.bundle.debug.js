// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__pick = /*@__PURE__*/ _register("__tests__/template.marko/setup/pick#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.pick)));
const $if_content__setup = ($scope) => {
	$if_content__pick._($scope);
	_text($scope["#text/0"], $scope._["#LoopKey"]);
};
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<b><!> <!></b>", "D%c%", $if_content__setup);
const $for_content__on = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.on ? 0 : 1), 5);
const $for_content__pick = /*@__PURE__*/ _const("pick", $if_content__pick);
const $for_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+one+two#3", 9, ($scope) => $for_content__pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $for_content__one = /*@__PURE__*/ _const("one", $for_content__flip__OR__one__OR__two);
const $for_content__two = /*@__PURE__*/ _const("two", $for_content__flip__OR__one__OR__two);
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$for_content__flip($scope, false);
}));
const $for_content__setup = ($scope) => {
	$for_content__on._($scope);
	$for_content__one($scope, "one");
	$for_content__two($scope, "two");
	$for_content__setup__script($scope);
};
const $for_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#2", /*@__PURE__*/ _fill_let("flip/6", $for_content__flip__OR__one__OR__two));
const $for_content__$params = ($scope, item) => $for_content__flip($scope, item?.start);
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><button>flip</button>", "b%b ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
