// tags/toasts.marko
var toasts_default = _template("__tests__/tags/toasts.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/toasts.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		let list = [];
		_html("<output class=toasts>");
		_for_of(list, (text) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", text)}</p>`);
			_scope($scope2_id, {}, "__tests__/tags/toasts.marko", "4:6");
		}, 0, $scope1_id, "#output/0", 1, 1, 1, "</output>", 1);
		const $return = _resume_scoped(function(text) {
			list = [...list, text];
		}, "__tests__/tags/toasts.marko_1/_return", $scope1_id);
		_scope($scope1_id, { list }, "__tests__/tags/toasts.marko", "1:2", { list: "2:8" });
		return $return;
	}, $scope0_id, "#shared/0");
	let toast = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/1", $shared, "__tests__/tags/toasts.marko_0_toast#2/var");
	_shared_scope($scope0_id, "#shared/0", $shared);
	const $return2 = toast;
	_scope($scope0_id, {}, "__tests__/tags/toasts.marko", 0);
	return $return2;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	const $rows__closures = new Set();
	let show = true;
	let rows = [1, 2];
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(0, 1), () => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (show) {
					const $scope4_id = _scope_id();
					_html(`<button class=a>a</button>${_el_mark($scope4_id, "#button/0")}`);
					const $childScope = _peek_scope_id();
					let toast = toasts_default({});
					_var($scope4_id, "#scopeOffset/2", $childScope, "__tests__/template.marko_4_toast#3/var");
					_script($scope4_id, "__tests__/template.marko_4");
					_scope($scope4_id, {
						toast,
						"#childScope/1": _existing_scope($childScope)
					}, "__tests__/template.marko", "8:8", { toast: "10:17" });
					_debug_assert_hoist(toast);
					return 0;
				}
			}, $scope2_id, "#text/0");
			_for_of(rows, (row) => {
				const $scope5_id = _scope_id();
				_html(`<button${_attr_class(`row-${row}`)}>${_text_mark($scope5_id, "#text/1", row)}</button>${_el_mark($scope5_id, "#button/0")}`);
				const $childScope2 = _peek_scope_id();
				let toast = toasts_default({});
				_var($scope5_id, "#scopeOffset/3", $childScope2, "__tests__/template.marko_5_toast#6/var");
				_script($scope5_id, "__tests__/template.marko_5");
				_scope($scope5_id, {
					row,
					toast,
					"#childScope/2": _existing_scope($childScope2)
				}, "__tests__/template.marko", "12:8", {
					row: "12:12",
					toast: "14:17"
				});
				_debug_assert_hoist(toast);
			}, 0, $scope2_id, "#text/1");
			_subscribe($rows__closures, _subscribe($show__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:6"), "__tests__/template.marko_2_show#0:3/subscribe"), "__tests__/template.marko_2_rows#0:4/subscribe");
		});
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/template.marko_3*content");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}<button class=remove>remove</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		rows,
		"ClosureScopes:show/5": $show__closures,
		"ClosureScopes:rows/6": $rows__closures
	}, "__tests__/template.marko", 0, {
		show: "2:6",
		rows: "3:6"
	});
}, 1);
