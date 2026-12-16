// tags/toasts.marko
var toasts_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("c1", () => {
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
		}, "c0", $scope1_id);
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

// tags/thrower.marko
var thrower_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", (() => {
		throw new Error("ERROR!");
	})(), {}, 0, 0, 0);
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		_scope_id();
		toasts_default({});
		thrower_default({});
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a0");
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
