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
	const $show__closures = /* @__PURE__ */ new Set();
	const $rows__closures = /* @__PURE__ */ new Set();
	let show = true;
	let rows = [1, 2];
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter(0, 1), () => {
			const $scope2_id = _scope_id();
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<button class=a>a</button>${_el_mark($scope4_id, "a")}`);
					const $childScope = _peek_scope_id();
					let toast = toasts_default({});
					_var($scope4_id, "c", $childScope, "a0");
					_script($scope4_id, "a1");
					_scope($scope4_id, {
						d: toast,
						b: _existing_scope($childScope)
					});
					return 0;
				}
			}, $scope2_id, "a");
			_for_of(rows, (row) => {
				const $scope5_id = _scope_id();
				_html(`<button${_attr_class(`row-${row}`)}>${_text_mark($scope5_id, "b", row)}</button>${_el_mark($scope5_id, "a")}`);
				const $childScope2 = _peek_scope_id();
				let toast = toasts_default({});
				_var($scope5_id, "d", $childScope2, "a2");
				_script($scope5_id, "a3");
				_scope($scope5_id, {
					f: row,
					g: toast,
					c: _existing_scope($childScope2)
				});
			}, 0, $scope2_id, "b");
			_subscribe($rows__closures, _subscribe($show__closures, _scope($scope2_id, {}), "a4"), "a5");
		});
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading...");
	}, void 0, "a6");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}<button class=remove>remove</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a7");
	_scope($scope0_id, {
		d: show,
		e: rows,
		f: $show__closures,
		g: $rows__closures
	});
}, 1);
