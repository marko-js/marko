// tags/sprites.marko
var sprites_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_shared("b0", () => {
		const $scope1_id = _scope_id();
		_html("<svg hidden><symbol id=dot viewBox=\"0 0 2 2\"><circle cx=1 cy=1 r=1></circle></symbol></svg>");
		_scope($scope1_id, {});
	}, $scope0_id, "a");
	_html("<svg class=icon><use href=#dot></use></svg>");
});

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
	_shared_var($scope0_id, "b", $shared, "c2");
	_shared_scope($scope0_id, "a", $shared);
	const $return2 = toast;
	_scope($scope0_id, {});
	return $return2;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	sprites_default({});
	const $childScope = _peek_scope_id();
	let toast = toasts_default({});
	_var($scope0_id, "c", $childScope, "a0");
	_html(`<button>save</button>${_el_mark($scope0_id, "d")}</main>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: toast,
		b: _existing_scope($childScope)
	});
}, 1);
