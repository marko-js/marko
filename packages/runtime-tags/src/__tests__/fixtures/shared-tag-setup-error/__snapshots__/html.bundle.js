// tags/toasts.marko
let first = true;
var toasts_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		let list = [];
		_html(`${_escape((() => {
			if (first) {
				first = false;
				throw new Error("first");
			}
		})())}<output class=toasts>`);
		_for_of(list, (text) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", text)}</p>`);
			_scope($scope2_id, {});
		}, 0, $scope1_id, "b", 1, 1, 1, "</output>", 1);
		const $return = _resume_scoped(function(text) {
			list = [...list, text];
		}, "b0", $scope1_id);
		_scope($scope1_id, { c: list });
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
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		_scope_id();
		toasts_default({});
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a0");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			const $childScope = _peek_scope_id();
			let toast = toasts_default({});
			_var($scope3_id, "b", $childScope, "a1");
			_html(`<button>a</button>${_el_mark($scope3_id, "c")}`);
			_script($scope3_id, "a2");
			_scope($scope3_id, {
				d: toast,
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", $wg__input_show, $wg__input_show);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
}, 1);
