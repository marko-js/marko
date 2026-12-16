// template.marko
const $load_Dialog_trigger = /*@__PURE__*/ _load_trigger("_a", /*@__PURE__*/ _load_idle_trigger());
let $load_Dialog_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Dialog_trigger(($_) => import("./v:dialog.marko.setup.mjs")));
const $if_content__setup = ($scope) => $load_Dialog_setup($scope, $scope.b, $scope.a);
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, true);
}));

// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $shared_content__count = /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a));
const $shared_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
};
const $shared = /*@__PURE__*/ _shared(2, "d1", ($_) => $count, 0, 0, $shared_content__setup);
const $count = _shared_var_resume("d1", /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e)), 2);
const $setup__script = _script("d2", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], +$scope.e + 1);
}));
function $setup($scope) {
	$shared($scope);
	$setup__script($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed.d0 = $valueChange;

// dialog.marko
const $template = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
function $setup($scope) {
	$setup$1($scope.a);
}

// v:dialog.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
