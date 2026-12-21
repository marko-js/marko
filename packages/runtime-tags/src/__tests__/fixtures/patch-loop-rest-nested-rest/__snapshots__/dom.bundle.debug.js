// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
const $if_content2__name__OR__$data2_x = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.name + $scope._.$data2_x));
const $if_content2__name = /*@__PURE__*/ _register("__tests__/template.marko/setup/name#9", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__name__OR__$data2_x));
const $if_content2__setup = ($scope) => {
	$if_content2__name._($scope);
	$if_content2__$data2_x._($scope);
};
const $if_content2__$data2_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/$data2_x#10", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__name__OR__$data2_x));
const $for_content2__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content2__setup);
const $for_content2__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#8", /*@__PURE__*/ _fill_let("open/5", ($scope) => $for_content2__if($scope, $scope.open ? 0 : 1)));
const $for_content2__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content2__open($scope, !$scope.open);
}));
const $for_content2__setup = ($scope) => {
	$for_content2__open($scope, true);
	$for_content2__setup__script($scope);
};
const $for_content2__name = /*@__PURE__*/ _const("name", ($scope) => {
	_text($scope["#text/1"], $scope.name);
	$if_content2__name($scope);
});
const $for_content2__$params = ($scope, $temp2) => {
	$for_content2__name($scope, $temp2.data.name);
	$for_content2__$data2_x($scope, $temp2.data.x);
};
const $for_content2__$data2_x = /*@__PURE__*/ _const("$data2_x", $if_content2__$data2_x);
const $if_content__name__OR__data__OR__$data_x = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.name + $scope._.$data_x + ":" + Object.keys($scope._.data).join("+")), 2);
const $if_content__name = /*@__PURE__*/ _register("__tests__/template.marko/setup/name#4", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__data__OR__$data_x));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__data._($scope);
	$if_content__$data_x._($scope);
};
const $if_content__data = /*@__PURE__*/ _register("__tests__/template.marko/setup/data#5", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__data__OR__$data_x));
const $if_content__$data_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/$data_x#6", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__data__OR__$data_x));
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/5", ($scope) => $for_content__if($scope, $scope.open ? 0 : 1)));
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__open($scope, !$scope.open);
}));
const $for_content__setup = ($scope) => {
	$for_content__open($scope, true);
	$for_content__setup__script($scope);
};
const $for_content__name = /*@__PURE__*/ _const("name", ($scope) => {
	_text($scope["#text/1"], $scope.name);
	$if_content__name($scope);
});
const $for_content__$params = ($scope, $temp) => $for_content__$data($scope, $temp.data);
const $for_content__$data = ($scope, $data) => {
	$for_content__data($scope, (({ name, ...data }) => data)($data));
	$for_content__name($scope, $data.name);
	$for_content__$data_x($scope, $data.x);
};
const $for_content__data = /*@__PURE__*/ _const("data", $if_content__data);
const $for_content__$data_x = /*@__PURE__*/ _const("$data_x", $if_content__$data_x);
const $for = /*@__PURE__*/ _for_of("#text/0", "<button> </button><!><!>", " D l%", $for_content__setup, $for_content__$params);
const $for2 = /*@__PURE__*/ _for_of("#text/1", "<button> </button><!><!>", " D l%", $for_content2__setup, $for_content2__$params);
const $input_items = ($scope, input_items) => {
	$for($scope, [input_items, (item) => item.id]);
	$for2($scope, [input_items, (item) => item.id]);
};
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
