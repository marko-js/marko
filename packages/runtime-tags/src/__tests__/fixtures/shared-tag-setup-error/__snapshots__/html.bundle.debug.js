// tags/toasts.marko
let first = true;
var toasts_default = _template("__tests__/tags/toasts.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/toasts.marko_0_toast#2/var", () => {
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
			_html(`<p>${_text_mark($scope2_id, "#text/0", text)}</p>`);
			_scope($scope2_id, {}, "__tests__/tags/toasts.marko", "6:6");
		}, 0, $scope1_id, "#output/1", 1, 1, 1, "</output>", 1);
		const $return = _resume_scoped(function(text) {
			list = [...list, text];
		}, "__tests__/tags/toasts.marko_1/_return", $scope1_id);
		_scope($scope1_id, { list }, "__tests__/tags/toasts.marko", "2:2", { list: "4:8" });
		return $return;
	}, $scope0_id, "#shared/0");
	let toast = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/1", $shared);
	_shared_scope($scope0_id, "#shared/0", $shared);
	const $return2 = toast;
	_scope($scope0_id, {}, "__tests__/tags/toasts.marko", 0);
	return $return2;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		toasts_default({});
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_2*content");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			const $childScope = _peek_scope_id();
			let toast = toasts_default({});
			_var($scope3_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_3_toast#3/var");
			_html(`<button>a</button>${_el_mark($scope3_id, "#button/2")}`);
			_script($scope3_id, "__tests__/template.marko_3");
			_scope($scope3_id, {
				toast,
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2", { toast: "6:11" });
			return 0;
		}
	}, $scope0_id, "#text/1", $wg__input_show, $wg__input_show);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
