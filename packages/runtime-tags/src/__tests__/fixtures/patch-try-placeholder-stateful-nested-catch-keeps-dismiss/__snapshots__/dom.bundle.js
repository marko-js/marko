// tags/note.marko
const $template = "<span> </span>";
const $input_label__script = _script_patch(_filled_id("b0 d"), ($scope) => _lifecycle($scope, {
	onMount: function() {
		console.log("mounted", $scope.d);
	},
	onDestroy: function() {
		console.log("destroyed", $scope.d);
	}
}));
const $input_label = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$input_label__script($scope);
});

// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b>", "D ", 0, $catch_content__$params);
const $placeholder_content__setup = ($scope) => $input_label($scope.a, "placeholder");
const $placeholder_content = _content$1("a0", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $placeholder_content__setup);
