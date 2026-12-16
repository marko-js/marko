// tags/toasts.marko
var toasts_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		let list = [];
		_html("<output class=toasts>");
		_for_of(list, (text) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", text)}</p>`);
			_scope($scope2_id, {});
		}, 0, $scope1_id, "a", 1, 1, 1, "</output>", 1);
		const $return = _resume_scoped(function(text) {
			list = [...list, text];
		}, "b0", $scope1_id);
		_scope($scope1_id, { b: list });
		return $return;
	}, $scope0_id, "a");
	let toast = _shared_return($shared);
	_shared_var($scope0_id, "b", $shared);
	_shared_scope($scope0_id, "a", $shared);
	const $return2 = toast;
	_scope($scope0_id, {});
	return $return2;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		toasts_default({});
		_await($scope1_id, "b", resolveAfter(0, 2), () => {
			_scope_id();
			_html("done");
		}, 0);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading...");
	}, void 0, "a0");
	const $childScope = _peek_scope_id();
	let toast = toasts_default({});
	_var($scope0_id, "c", $childScope, "a1");
	_html(`<button>a</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		e: toast,
		b: _existing_scope($childScope)
	});
}, 1);
