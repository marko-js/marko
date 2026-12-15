// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", resolveAfter("done", 1), (v) => {
					const $scope4_id = _scope_id();
					_portal_attr("body", "data-mode", "done");
					_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#1/portal", 1);
					_portal_body("body", () => {
						const $scope5_id = _scope_id();
						_html("<span id=late>late</span>");
					}, $scope4_id, "#portal/2");
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
				_html("<span>loading</span>");
			}, void 0, "__tests__/template.marko_3*content");
			_try($scope1_id, "#text/1", () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_await($scope6_id, "#text/0", rejectAfter(new Error("fail"), 1), (v) => {
					const $scope11_id = _scope_id();
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope7_id = _scope_id();
				_html("<span>loading</span>");
			}, (err) => {
				const $scope8_reason = _scope_reason();
				const $scope8_id = _scope_id();
				const $portal_mask = _portal_attr("body", "data-error", err.message);
				_portal_resume($scope8_id, "__tests__/template.marko_8_#portal_resume#0/portal", $portal_mask, { "Portal:0": $portal_mask }, _write_guard($scope8_reason, 0));
				_portal_body("body", () => {
					const $scope9_id = _scope_id();
					_html("<span id=failure>failed</span>");
					_portal_class("body", "failed");
					_portal_resume($scope9_id, "__tests__/template.marko_9_#portal_resume#0/portal", 1);
					_portal_body("body", () => {
						const $scope10_id = _scope_id();
						_html("<em>nested</em>");
					}, $scope9_id, "#portal/1");
				}, $scope8_id, "#portal/1");
				_html("<span>error</span>");
				_write_if($scope8_reason, 0) && _scope($scope8_id, {}, "__tests__/template.marko", "14:5");
			}, "__tests__/template.marko_7*content", "__tests__/template.marko_8*content");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
