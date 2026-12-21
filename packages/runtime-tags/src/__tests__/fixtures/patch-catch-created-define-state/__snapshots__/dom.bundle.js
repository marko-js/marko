// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope.b, input_label);

// template.marko
const $Inner_content__walks = "b%/&c";
const $Inner_content__template = "<!><!><!>";
const $LazyBody_content__walks = "b%/&c";
const $LazyBody_content__template = "<!><!><!>";
const $ChildBody_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks);
const $ChildBody_content__template = $template;
const $OwnBody_content__walks = " Db%l";
const $OwnBody_content__template = "<button>own:<!></button>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks);
const $Outer_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template);
let $load_LazyChild_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:lazy-child.marko.setup.mjs"));
let $load_LazyChild_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy-child.marko.input_label.mjs"), "_b");
const $Outer_content__setup = ($scope) => {
	$scope.a._ = $scope._;
	$Inner_content__setup($scope.a);
};
const $OwnBody_content__count = /*@__PURE__*/ _fill("c13", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c)));
const $OwnBody_content__setup__script = _script("c9", ($scope) => _on($scope.a, "click", function() {
	$OwnBody_content__count($scope, +$scope.c + 1);
}));
const $OwnBody_content__setup = ($scope) => {
	$OwnBody_content__count($scope, 0);
	$OwnBody_content__setup__script($scope);
};
const $catch_content__setup = ($scope) => {
	$scope.b._ = $scope._;
	$LazyBody_content__setup($scope.b);
	$scope.c._ = $scope._;
	$ChildBody_content__setup($scope.c);
	$OwnBody_content__setup($scope.d);
	$scope.e._ = $scope._;
	$Outer_content__setup($scope.e);
};
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("c7", /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `<b> </b>${_w0}${_w1}${_w2}${_w3}<!>`)($LazyBody_content__template, $ChildBody_content__template, $OwnBody_content__template, $Outer_content__template), /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `D l/${_w0}&/${_w1}&/${_w2}&/${_w3}&b`)($LazyBody_content__walks, $ChildBody_content__walks, $OwnBody_content__walks, $Outer_content__walks), $catch_content__setup, $catch_content__$params);
const $Inner_content__input_label = /*@__PURE__*/ _closure_get_setup("c5", 5, ($scope) => $load_LazyChild_tag_input_label($scope.b, $scope._.d), 0, "c11", 2);
const $Inner_content__setup = ($scope) => {
	$Inner_content__input_label($scope);
	$load_LazyChild_setup($scope, $scope.b, $scope.a);
};
const $ChildBody_content__input_label = /*@__PURE__*/ _closure_get_setup("c3", 5, ($scope) => $input_label($scope.a, $scope._.d), 0, "c11", 1);
const $ChildBody_content__setup = ($scope) => {
	$ChildBody_content__input_label($scope);
	$setup($scope.a);
};
const $LazyBody_content__input_label = /*@__PURE__*/ _closure_get_setup("c1", 5, ($scope) => $load_LazyChild_tag_input_label($scope.b, $scope._.d), 0, "c11", 0);
const $LazyBody_content__setup = ($scope) => {
	$LazyBody_content__input_label($scope);
	$load_LazyChild_setup($scope, $scope.b, $scope.a);
};

// lazy-child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $count = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope.b, input_label);

// v:lazy-child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
