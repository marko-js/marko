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
	}, 0, $scope0_id, "#shared/0");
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
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id();
			let toast = toasts_default({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_1_toast#4/var");
			_html(`<button class=a>a</button>${_el_mark($scope1_id, "#button/2")}`);
			_await($scope1_id, "#text/3", resolveAfter("late", 1), (value) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_escape(value)}</span>`);
			}, 0);
			_script($scope1_id, "__tests__/template.marko_1");
			_scope($scope1_id, {
				toast,
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "4:4", { toast: "5:13" });
			return 0;
		}
	}, $scope0_id, "#text/0");
	const $childScope2 = _peek_scope_id();
	let toast = toasts_default({});
	_var($scope0_id, "#scopeOffset/2", $childScope2, "__tests__/template.marko_0_toast#6/var");
	_html(`<button class=b>b</button>${_el_mark($scope0_id, "#button/3")}<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/4")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		toast,
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		show: "2:6",
		toast: "11:11"
	});
}, 1);
