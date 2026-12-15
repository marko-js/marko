// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", resolveAfter("done", 1), (v) => {
					const $scope4_id = _scope_id();
					_portal_attr("body", "data-mode", "done");
					_portal_resume($scope4_id, "a1", 1);
					_portal_body("body", () => {
						_scope_id();
						_html("<span id=late>late</span>");
					}, $scope4_id, "c");
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_resume($scope3_id, "a0", 1);
				_html("<span>loading</span>");
			}, void 0, "a2");
			_try($scope1_id, "b", () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_await($scope6_id, "a", rejectAfter(/* @__PURE__ */ new Error("fail"), 1), (v) => {
					_scope_id();
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<span>loading</span>");
			}, (err) => {
				const $scope8_reason = _scope_reason();
				const $scope8_id = _scope_id();
				const $portal_mask = _portal_attr("body", "data-error", err.message);
				_portal_resume($scope8_id, "a4", $portal_mask, { "S0": $portal_mask }, _write_guard($scope8_reason, 0));
				_portal_body("body", () => {
					const $scope9_id = _scope_id();
					_html("<span id=failure>failed</span>");
					_portal_class("body", "failed");
					_portal_resume($scope9_id, "a3", 1);
					_portal_body("body", () => {
						_scope_id();
						_html("<em>nested</em>");
					}, $scope9_id, "b");
				}, $scope8_id, "b");
				_html("<span>error</span>");
				_write_if($scope8_reason, 0) && _scope($scope8_id, {});
			}, "a5", "a6");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a7");
	_scope($scope0_id, { c: open });
}, 1);
