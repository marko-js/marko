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
	}, 0, $scope0_id, "a");
	let toast = _shared_return($shared);
	_shared_var($scope0_id, "b", $shared, "b2");
	_shared_scope($scope0_id, "a", $shared);
	const $return2 = toast;
	_scope($scope0_id, {});
	return $return2;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", resolveAfter(0, 1), () => {
					const $scope4_id = _scope_id();
					const $childScope = _peek_scope_id();
					let toast = toasts_default({});
					_var($scope4_id, "b", $childScope, "a0");
					_html(`<button class=a>a</button>${_el_mark($scope4_id, "c")}`);
					_script($scope4_id, "a1");
					_scope($scope4_id, {
						d: toast,
						a: _existing_scope($childScope)
					});
				});
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading...");
			}, void 0, "a2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}<button class=other>other</button>${_el_mark($scope0_id, "d")}</main>`);
	_script($scope0_id, "a5");
	_scope($scope0_id, { e: show });
}, 1);
